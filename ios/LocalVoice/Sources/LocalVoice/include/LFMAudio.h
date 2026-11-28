#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN
/// Create and use on a serial inference queue. Audio buffers contain mono PCM16.
@interface LFMAudio : NSObject
- (nullable instancetype)initWithModel:(NSString *)model projector:(NSString *)projector;
- (BOOL)replyTo:(NSData *)pcm prompt:(NSString *)prompt cancelled:(BOOL (^)(void))cancelled output:(void (^)(NSData *, NSData *))output;
@end
NS_ASSUME_NONNULL_END
