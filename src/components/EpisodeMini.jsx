import '../pages/Location.css'

export default function EpisodeMini(props) {
    const obj = props.obj;

    return (
        <div className="location-mini">
            <h3 className="name"><a href={"/episodes/" + obj.id}>{obj.name}</a></h3>
            <ul className="items">
                <li className="item"><span className="bold">Episode: </span>{obj.episode}</li>
                <li className="item"><span className="bold">Air date: </span>{obj.air_date}</li>
            </ul>
        </div>
    )
}
