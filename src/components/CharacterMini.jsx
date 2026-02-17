import {useState} from 'react';
import './Character.css'
import loadingImg from '../assets/loading.gif'

export default function CharacterMini(props) {
    const obj = props.obj;

    const [isLoadingImg, setLoadingImg] = useState(true);
    const handleLoad = () => {
        setLoadingImg(false);
    }

    return (
        <div className="character-mini">
            <h3 className="name"><a href={"/characters/" + obj.id}>{obj.name}</a></h3>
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
        </div>
    )
}
