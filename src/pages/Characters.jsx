import { useEffect, useState, useRef } from "react";
import CharacterMini from "../components/CharacterMini";

async function getPage(params) {
    const url = new URL('https://rickandmortyapi.com/api/character');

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

export default function Characters() {
    const [chars, setChars] = useState([]);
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
                const c = await getPage(params);
                if (!cancelled) {
                    setChars(prev => (params.page === 1 ? c.results : [...prev, ...c.results]));
                    setMaxPages(c.info.pages);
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
        if (form.get("species")) newParams.species = form.get("species");
        if (form.get("type")) newParams.type = form.get("type");
        if (form.get("status") !== "any") newParams.status = form.get("status");
        if (form.get("gender") !== "any") newParams.gender = form.get("gender");

        setChars([]);
        setParams(newParams);
    }

    return (
        <>
            <h1>CHARACTERS</h1>
            <form onSubmit={handleFilter}>
                <input placeholder="Name" type="text" name="name"></input>
                <select placeholder="Status" name="status">
                    <option value="any" defaultChecked>Any</option>
                    <option value="alive">Alive</option>
                    <option value="dead">Dead</option>
                    <option value="unknown">Unknown</option>
                </select>
                <input placeholder="Species" type="text" name="species"></input>
                <input placeholder="Type" type="text" name="type"></input>
                <select placeholder="Gender" name="gender">
                    <option value="any" defaultChecked>Any</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="genderless">Genderless</option>
                    <option value="unknown">Unknown</option>
                </select>
                <button type="submit">FILTER</button>
            </form>

            {error && <div className="error">{error}</div>}
            <div className="characters">
                {chars.map((c) => (
                    <CharacterMini obj={c} key={c.id} />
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