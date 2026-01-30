const StoreFilterDrawer = ({ options, open, onClose, onApply, selectedFiltteroption, setSelectedFiltteroption }) => {

    //console.log("selectedFiltteroption", selectedFiltteroption);
    if (!open) return null;

    return (
        <div
            className="store-filter-overlay"
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.5)",
                zIndex: 9999,
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
            }}
            onClick={onClose}
        >
            <div
                className="store-filter-drawer"
                style={{
                    background: "#fff",
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20,
                    width: "100%",
                    maxWidth: 400,
                    margin: "0 auto",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
                    paddingBottom: 16,
                }}
                onClick={e => e.stopPropagation()}
            >
                <div
                    className="flex justify-between items-center px-4 py-3 border-bottom"
                    style={{
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                        background: "#fff",
                        borderBottom: "1px solid #eee",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <h3 style={{ fontWeight: 600, fontSize: 16 }}>Filter Sellers By</h3>
                    <button
                        onClick={onClose}
                        style={{
                            background: "none",
                            border: "none",
                            color: "#888",
                            fontSize: 14,
                            cursor: "pointer",
                        }}
                    >
                        ✕
                    </button>
                </div>
                <div style={{ padding: 16 }}>
                    {options.map(opt => (
                        <label
                            key={opt.id}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: 16,
                                cursor: "pointer",
                            }}
                        >
                            <input
                                type="radio"
                                name="sellerFilter"
                                value={opt.id}
                                checked={selectedFiltteroption === opt.id}
                                onChange={() => setSelectedFiltteroption(opt.id)}
                                style={{
                                    accentColor: "#fed414",
                                    width: 18,
                                    height: 18,
                                    marginRight: 10,
                                }}
                            />
                            <span style={{ fontSize: 15 }}>{opt.label}</span>
                        </label>
                    ))}
                </div>
                <div style={{ padding: 16, borderTop: "1px solid #eee" }}>
                    <button
                        onClick={() => {
                            onApply(selectedFiltteroption);
                        }}
                        style={{
                            width: "100%",
                            background: "#fed414",
                            color: "#222",
                            fontWeight: 600,
                            fontSize: 16,
                            padding: "12px 0",
                            borderRadius: 8,
                            border: "none",
                            cursor: "pointer",
                        }}
                    >
                        Apply
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StoreFilterDrawer;