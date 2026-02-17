import { useEffect, useState, useRef } from "react";
import LocationMini from "../components/LocationMini";

async function getPage(params) {
    const url = new URL('https://rickandmortyapi.com/api/location');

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

export default function Locations() {
    const [locs, setLocs] = useState([]);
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
                const l = await getPage(params);
                if (!cancelled) {
                    setLocs(prev => (params.page === 1 ? l.results : [...prev, ...l.results]));
                    setMaxPages(l.info.pages);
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
        if (form.get("type")) newParams.type = form.get("type");
        if (form.get("dimension")) newParams.dimension = form.get("dimension");

        setLocs([]);
        setParams(newParams);
    }

    return (
        <>
            <h1>LOCATIONS</h1>
            <form onSubmit={handleFilter}>
                <input placeholder="Name" type="text" name="name"></input>
                <input placeholder="Type" type="text" name="type"></input>
                <input placeholder="Dimension" type="text" name="dimension"></input>
                <button type="submit">FILTER</button>
            </form>

            {error && <div className="error">{error}</div>}
            <div className="locations">
                {locs.map((l) => (
                    <LocationMini obj={l} key={l.id} />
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