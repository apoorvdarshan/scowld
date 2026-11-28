#import "LFMAudio.h"
#include <llama/llama.h>
#include <llama/mtmd-helper.h>
#include <algorithm>
#include <cmath>
#include <mutex>
#include <vector>

@implementation LFMAudio {
    llama_model *_model;
    llama_context *_ctx;
    mtmd_context *_media;
}
- (instancetype)initWithModel:(NSString *)model projector:(NSString *)projector {
    self = [super init];
    if (!self) return nil;
    static std::once_flag backend;
    std::call_once(backend, [] { llama_backend_init(); });
    _model = llama_model_load_from_file(model.fileSystemRepresentation, llama_model_default_params());
    if (!_model) return nil;
    auto params = llama_context_default_params();
    params.n_ctx = 4096;
    params.n_batch = 256;
    params.embeddings = true;
    params.pooling_type = LLAMA_POOLING_TYPE_NONE;
    _ctx = llama_init_from_model(_model, params);
    if (!_ctx) return nil;
    _media = mtmd_init_from_file(projector.fileSystemRepresentation, _model, mtmd_context_params_default());
    return _media ? self : nil;
}
- (void)dealloc {
    if (_media) mtmd_free(_media);
    if (_ctx) llama_free(_ctx);
    if (_model) llama_model_free(_model);
}
- (BOOL)replyTo:(NSData *)pcm prompt:(NSString *)prompt cancelled:(BOOL (^)(void))cancelled output:(void (^)(NSData *, NSData *))output {
    llama_memory_clear(llama_get_memory(_ctx), true);
    const size_t count = pcm.length / 2;
    std::vector<float> samples(count);
    auto data = static_cast<const int16_t *>(pcm.bytes);
    for (size_t i = 0; i < count; ++i) samples[i] = data[i] / 32768.f;
    mtmd::bitmap_ptr bitmap(count ? mtmd_bitmap_init_from_audio(count, samples.data()) : nullptr);
    const mtmd_bitmap *media = bitmap.get();
    const std::string prefix = std::string(prompt.UTF8String) + (count ? mtmd_default_marker() : "");
    mtmd_input_text input{prefix.c_str(), prefix.size(), true, true};
    mtmd::input_chunks chunks(mtmd_input_chunks_init());
    if (cancelled() || mtmd_tokenize(_media, chunks.ptr.get(), &input, count ? &media : nullptr, count ? 1 : 0)) return NO;
    llama_pos past = 0;
    if (mtmd_helper_eval_chunks(_media, _ctx, chunks.ptr.get(), 0, 0, 256, true, &past)) return NO;
    mtmd_helper::gen_audio gen;
    gen.init(_ctx, _media);
    if (!gen.valid()) return NO;
    auto options = mtmd_helper_gen_audio_inp_default();
    options.prompt = "<|im_end|>\n<|im_start|>assistant\n";
    options.prompt_len = strlen(options.prompt);
    options.n_past = past;
    options.out_mode = MTMD_HELPER_GEN_AUDIO_OUT_MIXED;
    options.out_type = MTMD_HELPER_GEN_AUDIO_OUTTYPE_PCM;
    options.stream = true;
    if (gen.set_input(&options)) return NO;
    int status;
    do { status = gen.step_prompt(256); } while (status > 0 && !cancelled());
    if (status < 0 || cancelled()) return NO;
    auto vocab = llama_model_get_vocab(_model);
    const float *hidden = llama_get_embeddings_ith(_ctx, -1);
    auto emitAudio = [&]() -> bool {
        int rate; const char *bytes; size_t size; int64_t frames;
        if (gen.get_output(&rate, &bytes, &size, &frames)) return false;
        if (!size) return true;
        if (rate != 24000) return false;
        std::vector<int16_t> audio(size / sizeof(float));
        auto floats = reinterpret_cast<const float *>(bytes);
        for (size_t i = 0; i < audio.size(); ++i) audio[i] = (int16_t)lrintf(std::clamp(floats[i], -1.f, 1.f) * 32767.f);
        output([NSData dataWithBytes:audio.data() length:audio.size()*2], [NSData data]);
        return true;
    };
    for (int i = 0; i < 768 && !cancelled(); ++i) {
        llama_token token = LLAMA_TOKEN_NULL;
        if (gen.next_is_text()) {
            auto logits = llama_get_logits_ith(_ctx, -1);
            if (!logits) return NO;
            token = (llama_token)(std::max_element(logits, logits + llama_vocab_n_tokens(vocab)) - logits);
            char piece[512];
            int n = llama_token_to_piece(vocab, token, piece, sizeof(piece), 0, false);
            if (n > 0) output([NSData data], [NSData dataWithBytes:piece length:n]);
        }
        bool stop = false;
        if (gen.step_gen(token, hidden, &hidden, &stop) || !emitAudio()) return NO;
        if (stop || !hidden) break;
    }
    return !cancelled() && gen.flush() == 0 && emitAudio();
}
@end
