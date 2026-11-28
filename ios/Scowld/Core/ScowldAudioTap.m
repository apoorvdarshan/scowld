#import "ScowldAudioTap.h"

BOOL ScowldInstallAudioTap(AVAudioNode *node, AVAudioFrameCount frames,
                           AVAudioFormat *format, AVAudioNodeTapBlock block) {
    @try {
#if __IPHONE_OS_VERSION_MAX_ALLOWED >= 270000
        if (@available(iOS 27.0, *)) {
            NSError *error = nil;
            return [node installTapOnBus:0 bufferSize:frames format:format error:&error block:block];
        }
#endif
        [node installTapOnBus:0 bufferSize:frames format:format block:block];
        return YES;
    } @catch (NSException *exception) {
        return NO;
    }
}
