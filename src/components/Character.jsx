import {useState} from 'react';
import './Character.css'
import loadingImg from '../assets/loading.gif'

export default function Character(props) {
    const obj = props.obj;

    const [isLoadingImg, setLoadingImg] = useState(true);
    const handleLoad = () => {
        setLoadingImg(false);
    }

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
