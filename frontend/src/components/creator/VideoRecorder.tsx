import React, { useRef, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Video, StopCircle, RotateCcw, Check } from 'lucide-react';

interface VideoRecorderProps {
    onRecordingComplete: (file: File) => void;
}

const VideoRecorder: React.FC<VideoRecorderProps> = ({ onRecordingComplete }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [completedBlob, setCompletedBlob] = useState<Blob | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [streamReady, setStreamReady] = useState(false);

    // Constants
    const TARGET_DURATION = 30; // seconds
    const CANVAS_WIDTH = 640;
    const CANVAS_HEIGHT = 480;

    useEffect(() => {
        startCamera();
        return () => {
            stopCamera();
        };
    }, []);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        let animationFrame: number;

        if (isRecording && canvasRef.current && videoRef.current) {
            interval = setInterval(() => {
                setRecordingTime((prev) => {
                    if (prev >= TARGET_DURATION) {
                        stopRecording();
                        return TARGET_DURATION;
                    }
                    return prev + 1;
                });
            }, 1000);

            // Draw to canvas loop
            const ctx = canvasRef.current.getContext('2d');
            const draw = () => {
                if (videoRef.current && ctx) {
                    // Draw video frame
                    ctx.drawImage(videoRef.current, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

                    // Draw Watermark Overlay
                    const now = new Date();
                    const timeString = now.toLocaleTimeString();
                    const dateString = now.toLocaleDateString();

                    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
                    ctx.fillRect(10, 10, 200, 60);

                    ctx.font = '16px Arial';
                    ctx.fillStyle = 'white';
                    ctx.fillText('ChatYou Verification', 20, 30);
                    ctx.font = '12px Arial';
                    ctx.fillText(`${dateString} ${timeString}`, 20, 50);

                    // Loop
                    animationFrame = requestAnimationFrame(draw);
                }
            };
            draw();
        }

        return () => {
            clearInterval(interval);
            cancelAnimationFrame(animationFrame);
        };
    }, [isRecording]);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: CANVAS_WIDTH, height: CANVAS_HEIGHT },
                audio: true
            });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.play(); // Explicitly play
                streamRef.current = stream;
                setStreamReady(true);
            }
        } catch (err: any) {
            console.error("Camera access error:", err);
            setError('Could not access camera/microphone. Please allow permissions.');
        }
    };

    const stopCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
    };

    const startRecording = () => {
        if (!canvasRef.current) return;

        // Record from Canvas stream (which has the watermark) + Audio from original stream
        const canvasStream = canvasRef.current.captureStream(30); // 30 FPS

        // Add audio track if available
        if (streamRef.current && streamRef.current.getAudioTracks().length > 0) {
            canvasStream.addTrack(streamRef.current.getAudioTracks()[0]);
        }

        const mediaRecorder = new MediaRecorder(canvasStream, { mimeType: 'video/webm' });
        mediaRecorderRef.current = mediaRecorder;
        chunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                chunksRef.current.push(event.data);
            }
        };

        mediaRecorder.onstop = () => {
            const blob = new Blob(chunksRef.current, { type: 'video/webm' });
            setCompletedBlob(blob);
            const file = new File([blob], 'verification.webm', { type: 'video/webm' });
            onRecordingComplete(file);
        };

        mediaRecorder.start();
        setIsRecording(true);
        setRecordingTime(0);
        setCompletedBlob(null);
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const handleRetake = () => {
        setCompletedBlob(null);
        setRecordingTime(0);
        startCamera(); // Restart camera preview
    };

    return (
        <div className="space-y-4">
            {error && <div className="text-red-500 text-sm">{error}</div>}

            <div className="relative rounded-lg overflow-hidden border border-border bg-black aspect-video flex items-center justify-center">
                {/* Hidden source video */}
                <video
                    ref={videoRef}
                    muted
                    className="absolute opacity-0"
                    playsInline
                />

                {/* Canvas for display & recording */}
                <canvas
                    ref={canvasRef}
                    width={CANVAS_WIDTH}
                    height={CANVAS_HEIGHT}
                    className={`w-full h-full object-cover ${completedBlob ? 'hidden' : 'block'}`}
                />

                {/* Playback preview */}
                {completedBlob && (
                    <video
                        src={URL.createObjectURL(completedBlob)}
                        controls
                        className="w-full h-full object-cover"
                    />
                )}

                {/* Overlay while recording */}
                {!completedBlob && streamReady && (
                    <div className="absolute top-4 right-4 bg-black/60 px-3 py-1 rounded-full text-white font-mono text-sm">
                        {recordingTime} / {TARGET_DURATION}s
                    </div>
                )}

                {!streamReady && !error && (
                    <div className="flex flex-col items-center text-white/50">
                        <Loader2 className="w-8 h-8 animate-spin mb-2" />
                        <p>Starting Camera...</p>
                    </div>
                )}
            </div>

            <div className="flex justify-center gap-4">
                {!completedBlob ? (
                    !isRecording ? (
                        <Button onClick={startRecording} disabled={!streamReady} className="gap-2 bg-red-600 hover:bg-red-700">
                            <Video className="w-4 h-4" /> Start Recording
                        </Button>
                    ) : (
                        <Button onClick={stopRecording} variant="secondary" className="gap-2">
                            <StopCircle className="w-4 h-4 text-red-600 animate-pulse" /> Stop ({recordingTime}s)
                        </Button>
                    )
                ) : (
                    <Button onClick={handleRetake} variant="outline" className="gap-2">
                        <RotateCcw className="w-4 h-4" /> Retake
                    </Button>
                )}
            </div>

            <p className="text-xs text-center text-muted-foreground">
                Please follow the prompts and record for at least 15 seconds. Ensure your face is clearly visible.
            </p>
        </div>
    );
};

export default VideoRecorder;
