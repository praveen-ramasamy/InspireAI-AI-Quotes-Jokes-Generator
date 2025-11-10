import { useState, useEffect } from "react";
import axios from "axios";

export default function Tabs() {
    const [activeTab, setActiveTab] = useState("quotes");
    const [jokes, setJokes] = useState([]);
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(false);

    async function apiCall(loadType) {
        try {
            setLoading(true);

            if (loadType === "jokes") {
                const jokesArr = [];
                for (let i = 0; i < 10; i++) {
                    const response = await axios.get("https://v2.jokeapi.dev/joke/Any");
                    const data = response.data;
                    const jokeText = data.joke
                        ? data.joke
                        : `${data.setup} — ${data.delivery}`;
                    jokesArr.push({
                        text: jokeText,
                        category: data.category,
                    });
                }
                setJokes((prev) => [...prev, ...jokesArr]);
            } else if (loadType === "quotes") {
                const quotesArr = [];
                for (let i = 0; i < 10; i++) {
                    const response = await axios.get("https://api.quotable.io/random");
                    const data = response.data;
                    quotesArr.push({
                        content: data.content,
                        author: data.author,
                    });
                }
                setQuotes((prev) => [...prev, ...quotesArr]);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    function hideShowTab(tabName) {
        setActiveTab(tabName);
        if (tabName === "jokes" && jokes.length === 0) apiCall("jokes");
    }
    
    useEffect(() => {
        apiCall("quotes");
    }, []);

    return (
        <section className="tabs" id="tabs">
            {/* Tab Buttons */}
            <div className="tab-buttons">
                <button
                    className={activeTab === "quotes" ? "active" : ""}
                    onClick={() => hideShowTab("quotes")}
                >
                    💬 AI Quotes
                </button>
                <button
                    className={activeTab === "jokes" ? "active" : ""}
                    onClick={() => hideShowTab("jokes")}
                >
                    😂 AI Jokes
                </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content" id="tabContent">
                {activeTab === "quotes" && (
                    <div id="quotes" className="grid">
                        {quotes.map((q, index) => (
                            <div className="card" key={index}>
                                <p>"{q.content}"</p>
                                <small>- {q.author}</small>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === "jokes" && (
                    <div id="jokes" className="grid">
                        {jokes.map((j, index) => (
                            <div className="card" key={index}>
                                <p>{j.text}</p>
                                <small>Category: {j.category}</small>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Load More Buttons */}
            <div style={{ textAlign: "center", marginTop: "20px" }}>
                {activeTab === "quotes" && (
                    <button
                        className="btn"
                        id="loadQuotes"
                        disabled={loading}
                        onClick={() => apiCall("quotes")}
                    >
                        {loading ? "Loading..." : "🔁 Load 10 More Quotes"}
                    </button>
                )}
                {activeTab === "jokes" && (
                    <button
                        className="btn"
                        id="loadJokes"
                        disabled={loading}
                        onClick={() => apiCall("jokes")}
                    >
                        {loading ? "Loading..." : "😂 Load 10 More Jokes"}
                    </button>
                )}
            </div>
        </section>
    );
}
