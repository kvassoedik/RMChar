import '../pages/Location.css'

export default function LocationMini(props) {
    const obj = props.obj;

    return (
        <div className="location-mini">
            <h3 className="name"><a href={"/locations/" + obj.id}>{obj.name}</a></h3>
            <ul className="items">
                <li className="item"><span className="bold">Type: </span>{obj.type}</li>
                <li className="item"><span className="bold">Dimension: </span>{obj.dimension}</li>
            </ul>
        </div>
    )
}
