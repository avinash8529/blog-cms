export default function SmallSpinner({ size = 12 }) {
    const px = `${size * 4}px`; // converts 12 → 48px, 16 → 64px

    return (
        <div className="flex justify-center items-center">
            <div
                className="rounded-full border-[6px] border-blue-600 border-t-transparent animate-spin"
                style={{
                    width: px,
                    height: px,
                    filter: "drop-shadow(0 0 8px rgba(59,130,246,0.7))",
                }}
            ></div>
        </div>
    );
}
