import { useState, useEffect } from 'react';
import { View, StyleSheet, Button } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

const videoSource = 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4';

export default function PlayVideoScreen() {
    const [isPlaying, setIsPlaying] = useState(false);

    const player = useVideoPlayer(videoSource, player => {
        player.loop = true;
    });

    useEffect(() => {
        const subscription = player.addListener('playingChange', ({ isPlaying }) => {
            setIsPlaying(isPlaying);
        });
        return () => subscription.remove();
    }, [player]);

    return (
        <View style={styles.container}>
            <VideoView
                style={styles.video}
                player={player}
                fullscreenOptions={{ supportedOrientations: 'landscape' }}
                allowsPictureInPicture
            />
            <View style={styles.buttons}>
                <Button
                    title={isPlaying ? 'Pause' : 'Play'}
                    onPress={() =>
                        isPlaying ? player.pause() : player.play()
                    }
                />
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#ecf0f1',
    },
    video: {
        alignSelf: 'center',
        width: 320,
        height: 200,
    },
    buttons: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

