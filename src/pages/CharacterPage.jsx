import {useState, useEffect} from 'react';
import { useParams } from 'react-router';
import '../components/Character.css'
import loadingImg from '../assets/loading.gif'

async function getCharacter(url) {
  const response = await fetch("https://rickandmortyapi.com/api/character/" + url, {
    method: 'GET'
  })
  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return await response.json();
}

export default function CharacterPage() {
    const {id} = useParams();

    const [obj, setObj] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [isLoadingImg, setLoadingImg] = useState(true);
        const handleLoad = () => {
            setLoadingImg(false);
        }

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
            setLoading(true);
            setError("");
            const c = await getCharacter(id);
            if (!cancelled) setObj(c);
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

    if (loading) return <div className='loading'>Loading...</div>;
    if (error) return <div className='error'>Error: {error}</div>;
    return (
        <div className="character">
            <h3 className="name">{obj.name}</h3>
                {isLoadingImg && (
                    <img
                        src={loadingImg}
                        className='image'
                    />
                )}
                {
                    <img
                        src={obj.image}
                        className='image'
                        onLoad={handleLoad}
                        style={isLoadingImg ? {display: 'none'} : {}}
                    />
                }
            <ul className="items">
                <li className="item"><span className="bold">Status: </span>{obj.status}</li>
                <li className="item"><span className="bold">Species: </span>{obj.species}</li>
                <li className="item"><span className="bold">Type: </span>{obj.type ? (obj.type) : ('Not specified')}</li>
                <li className="item"><span className="bold">Gender: </span>{obj.gender}</li>
                {obj.origin.name == "unknown" ? 
                    <li className="item"><span className="bold">Origin: </span>{obj.origin.name}</li>
                : <li className="item"><span className="bold">Origin: </span><a href={'/locations/' + obj.origin.url.split("/")[obj.origin.url.split("/").length - 1]}>{obj.origin.name}</a></li>}
                {obj.location.name == "unknown" ? 
                    <li className="item"><span className="bold">Location: </span>{obj.location.name}</li>
                : <li className="item"><span className="bold">Location: </span><a href={'/locations/' + obj.location.url.split("/")[obj.location.url.split("/").length - 1]}>{obj.location.name}</a></li>}
                <li className="item"><span className="bold">First episode: </span><a href={'/episodes/' + obj.episode[0].split("/")[obj.episode[0].split("/").length - 1]}>{obj.episode[0].split("/")[obj.episode[0].split("/").length - 1]}</a></li>
            </ul>
        </div>
    )
}

