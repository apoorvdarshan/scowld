#import <AVFAudio/AVFAudio.h>

NS_ASSUME_NONNULL_BEGIN
/// A route change or an occupied bus can raise an Objective-C exception, which Swift cannot catch.
FOUNDATION_EXPORT BOOL ScowldInstallAudioTap(AVAudioNode *node, AVAudioFrameCount frames,
                                             AVAudioFormat * _Nullable format, AVAudioNodeTapBlock block);
NS_ASSUME_NONNULL_END
