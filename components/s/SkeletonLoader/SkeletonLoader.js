export default function SkeletonLoader({
    count = 1,
    variant = "card",
    ...props
}) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    style={{
                        background:
                            "linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)",
                        backgroundSize: "200% 100%",
                        animation: "shimmer 1.5s infinite",
                        borderRadius: variant === "card" ? "16px" : "8px",
                        height: variant === "card" ? "180px" : "40px",
                        width: "100%",
                    }}
                    {...props}
                />
            ))}
            <style>{`
                @keyframes shimmer {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }
            `}</style>
        </>
    );
}
