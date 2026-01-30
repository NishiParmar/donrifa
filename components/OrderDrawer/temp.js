<Accordion expanded={this.state.expanded === 'panel2'}
    onChange={this.handleChange('panel2')}>
    <AccordionSummary
        // expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1bh-content"
        id="panel1bh-header"
    >
        <div className="w-100">
            <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                    <img className="state-img" src={next_checked} alt="next_checked" />
                    <div className={`state-tag d-flex align-items-center justify-content-center`}>
                        NOW
                                                </div>
                </div>
                <div>
                    <div className={`state-heading`}
                        style={this.state.isExpanded && this.state.expanded === "panel2"
                            ? { color: "#F50B38" }
                            : {}}>
                        Picking Started 2 / 6 Shopping
                                                </div>
                    <div style={{ fontWeight: 500, fontSize: "11px" }}>
                        <p>We’ll notify you for any changes to your order.</p>
                        {this.state.isExpanded
                            && this.state.expanded === "panel2"
                            && <div className={`d-flex align-items-center justify-content-center upload-button`}>
                                Upload Prescription
                                                                </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    </AccordionSummary>
    <AccordionDetails>
        <div className="w-100">
            <div className="rejected-class d-flex align-items-center justify-content-between" style={{ height: '25px' }}>
                <span className={`state-heading`} style={{ color: "#F50B38" }}>REJECTED ITEMS</span>
                <span style={{ fontWeight: 500, fontSize: "12px" }}>1 Items</span>
            </div>
            <div className={`details d-flex`}>
                <div style={{ width: "40px" }}>
                    icon
                                            </div>
                <div>
                    <div>Tropicana Mixed Fruit Delight Juice</div>
                    <div><span>Qty : 2 Strips</span><span>15 tablets in 1 strip</span></div>
                    <div>$250.31</div>
                    <div>Reason : Need Prescription</div>
                    <div>Remove</div>
                </div>
            </div>
            <div className="accepted-class d-flex align-items-center justify-content-between" style={{ height: '25px' }}>
                <span className={`state-heading`} style={{ color: "#16BC42" }}>APPROVED ITEMS</span>
                <span style={{ fontWeight: 500, fontSize: "12px" }}>1 Items</span>
            </div>
            <div className={`details d-flex`}>
                <div style={{ width: "40px" }}>
                    icon
                                            </div>
                <div>
                    <div>Tropicana Mixed Fruit Delight Juice</div>
                    <div><span>Qty : 2 Strips</span><span>15 tablets in 1 strip</span></div>
                    <div>$250.31</div>
                </div>
            </div>
        </div>
    </AccordionDetails>
</Accordion>