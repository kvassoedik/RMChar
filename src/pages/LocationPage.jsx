import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import './Location.css'

async function getCharacter(url) {
  const response = await fetch(url, {
    method: 'GET'
  })
  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return await response.json();
}

async function getLocation(id) {
    const url = new URL('https://rickandmortyapi.com/api/location');
    const response = await fetch(url + '/' + id, {
        method: 'GET'
    })
    if (!response.ok) {
        throw new Error(response.statusText);
    }
    return await response.json();
}

export default function LocationPage() {
    const {id} = useParams();

    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
            setLoading(true);
            setError("");
            const l = await getLocation(id);
            if (!cancelled) setLocation(l);
            } catch (e) {
            if (!cancelled) setError(e?.message || "Failed to load");
            } finally {
            if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [id]);

    const [residents, setResidents] = useState([]);
    const [loadingResidents, setLoadingResidents] = useState(false);
    const [residentsError, setResidentsError] = useState("");
    useEffect(() => {
        if (!location) {
            setResidents([]);
            return;
        }
        let cancelled = false;

        (async () => {
            try {
                setLoadingResidents(true);
                setResidentsError("");

                const data = await Promise.all(location.residents.map(getCharacter));
                if (!cancelled) setResidents(data);
            } catch (e) {
                if (!cancelled) setResidentsError(e?.message);
            } finally {
                if (!cancelled) setLoadingResidents(false);
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [location]);

    if (loading) return <div className='loading'>Loading...</div>;
    if (error) return <div className='error'>Error: {error}</div>;
    return (
        <div className="location">
            <h3 className="name">{location.name}</h3>
            <ul className="items">
                <li className="item"><span className="bold">Type: </span>{location.type}</li>
                <li className="item"><span className="bold">Dimension: </span>{location.dimension}</li>
                <li className="item"><span className="bold">Residents: </span>
                    {loadingResidents && 'Loading residents...'}
                    {residentsError && 'Error: ' + {residentsError}}
                    {!loadingResidents && !residentsError && (
                        <ul className='residents'>
                            {residents.map((r) => (
                                <li key={r.id}><a href={'/characters/' + r.id}>{r.name}</a></li>
                            ))}
                        </ul>
                    )}
                </li>
            </ul>
        </div>
    )
}
