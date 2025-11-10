
export default function Features() {
    return (
        <>
            <section className="features" style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", padding: "50px 20px" }}>
                <div className="feature-card"
                    style={{ flex: "1 1 220px", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)", borderRadius: "15px", padding: "30px", textAlign: "center", transition: "0.3s; box-shadow:0 8px 25px rgba(0,0,0,0.3)" }}>
                    <i className="lni lni-bulb" style={{fontSize:"36px", color:"#6bffb8", marginBottom:"15px"}}></i>
                    <h4 style={{color:"white", marginBottom:"10px"}}>AI Quote Generator</h4>
                    <p style={{color:"#ccc"}}>Create motivational quotes instantly using AI APIs.</p>
                </div>
                <div className="feature-card"
                    style={{ flex: "1 1 220px", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)", borderRadius: "15px", padding: "30px", textAlign: "center", transition: "0.3s; box-shadow:0 8px 25px rgba(0,0,0,0.3)" }}>
                    <i className="lni lni-emoji-smile" sstyle={{fontSize:"36px", color:"#ffcb6b", marginBottom:"15px"}}></i>
                    <h4 style={{color:"white", marginBottom:"10px"}}>Random Jokes</h4>
                    <p style={{color:"#ccc"}}>Get funny AI-generated jokes for a quick laugh.</p>
                </div>
                <div className="feature-card"
                    style={{ flex: "1 1 220px", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)", borderRadius: "15px", padding: "30px", textAlign: "center", transition: "0.3s; box-shadow:0 8px 25px rgba(0,0,0,0.3)" }}>
                    <i className="lni lni-rocket" style={{fontSize:"36px", color:"#ff6b6b", marginBottom:"15px"}}></i>
                    <h4 style={{color:"white", marginBottom:"10px"}}>Fast & Reliable</h4>
                    <p style={{color:"#ccc"}}>Instant content generation with smooth performance every time.</p>
                </div>
                <div className="feature-card"
                    style={{ flex: "1 1 220px", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)", borderRadius: "15px", padding: "30px", textAlign: "center", transition: "0.3s; box-shadow:0 8px 25px rgba(0,0,0,0.3)" }}>
                    <i className="lni lni-cloud-upload" style={{fontSize:"36px", color:"#57a0ff", marginBottom:"15px"}}></i>
                    <h4 style={{color:"white", marginBottom:"10px"}}>Instant Access</h4>
                    <p style={{color:"#ccc"}}>No login, no ads — just generate and enjoy.</p>
                </div>
            </section>
        </>
    )
}