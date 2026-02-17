import { useEffect, useState, useRef } from "react";
import EpidodeMini from "../components/EpisodeMini";

async function getPage(params) {
    const url = new URL('https://rickandmortyapi.com/api/episode');

    url.search = new URLSearchParams(params).toString()
    
    const response = await fetch(url, {
        method: 'GET'
    })
    if (!response.ok) {
        throw new Error(response.statusText);
    }
    const result = await response.json();
    return result;
}

export default function Episodes() {
    const [eps, setEps] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [showButton, setShowButton] = useState(false);

    const [maxPages, setMaxPages] = useState(1);

    const [params, setParams] = useState({
        "page": 1,
    })

    const bottomRef = useRef(null);
    useEffect(() => {
        let cancelled = false;
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth' 
        });


        (async () => {
            try {
                setLoading(true);
                setShowButton(false)
                setError("");
                const ep = await getPage(params);
                if (!cancelled) {
                    setEps(prev => (params.page === 1 ? ep.results : [...prev, ...ep.results]));
                    setMaxPages(ep.info.pages);
                }
            } catch (e) {
                if (!cancelled) setError(e?.message || "No results");
            } finally {
                if (!cancelled) {
                    setLoading(false);
                    setTimeout(() => {
                        setShowButton(true);
                    }, 250);
                }
                if (params.page > 1) {
                    setTimeout(() => {
                        bottomRef.current?.scrollIntoView({behavior: "smooth"});
                    }, 0)
                }
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [params])

    function handleFilter(e) {
        setShowButton(false);

        e.preventDefault();

        const form = new FormData(e.target);

        const newParams = {
            page: 1,
        }

        if (form.get("name")) newParams.name = form.get("name");
        if (form.get("episode")) newParams.episode = form.get("episode");

        setEps([]);
        setParams(newParams);
    }

    return (
        <>
            <h1>EPISODES</h1>
            <form onSubmit={handleFilter}>
                <input placeholder="Name" type="text" name="name"></input>
                <input placeholder="Episode" type="text" name="episode"></input>
                <button type="submit">FILTER</button>
            </form>

            {error && <div className="error">{error}</div>}
            <div className="episodes">
                {eps.map((ep) => (
                    <EpidodeMini obj={ep} key={ep.id} />
                ))}
            </div>
            <div ref={bottomRef} />
            <div style={{textAlign:"center"}}>  
            {showButton && !error && params.page < maxPages && 
                <button className="load-more" onClick={
                    () => {
                        setParams(prev => ({
                        ...prev,
                        page: prev.page + 1
                        }))
                    }
                }>{"LOAD MORE"}</button>
            }
            </div>
            {loading && <div className="loading">Loading...</div>}
        </>
    )
}