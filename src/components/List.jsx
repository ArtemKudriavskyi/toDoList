import Item from "./Item";

export default function List({tasks, foo}){
    
    return(
        <ul>
            {tasks.map(item=> <Item key={item.id} {...item} foo={foo}></Item>)}
        </ul>
    )
}