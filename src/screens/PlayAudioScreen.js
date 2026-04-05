import { View, StyleSheet, Button, Text } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

const audioSource = require('../../assets/audio.mp3');

export default function PlayAudioScreen() {
    const player = useAudioPlayer(audioSource);
    const status = useAudioPlayerStatus(player);

    function playSound() {
        player.seekTo(0);
        player.play();
    }

    function stopSound() {
        player.pause();
        player.seekTo(0);
    }

    function formatTime(seconds) {
        if (!seconds) return '00:00';
        const totalSeconds = Math.floor(seconds);
        const minutes = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    return (
        <View style={styles.container}>
            <Button title="Play Sound" onPress={playSound} />
            <View style={styles.spacer} />
            <Button
                title="Stop Sound"
                onPress={stopSound}
                disabled={!status.playing}
            />
            <View style={styles.spacer} />
            {status && (
                <Text style={styles.text}>
                    {formatTime(status.currentTime)} / {formatTime(status.duration)}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#ecf0f1',
        padding: 20,
    },
    spacer: {
        height: 20,
    },
    text: {
        textAlign: 'center',
        fontSize: 16,
        marginTop: 10,
    },
});
