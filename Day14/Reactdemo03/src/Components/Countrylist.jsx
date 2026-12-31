// hardcoding list items
// export default function Countrylist() {
//     const countries = ["India", "USA", "UK", "Canada", "Australia"];
//     return (
//         <div>
//             <h1>Country List</h1>
//             <ul>
//                <li>{countries[0]}</li>
//                <li>{countries[1]}</li>
//                <li>{countries[2]}</li>
//                <li>{countries[3]}</li>
//                <li>{countries[4]}</li>
//             </ul>
//         </div>
//     );
// }

//using loop
// export default function Countrylist() {
//     const countries = ["India", "USA", "UK", "Canada", "Australia"];
//     const listItems =[];
//     for (let i = 0; i < countries.length; i++) {
//         listItems.push(<li key={i}>{countries[i]}</li>);
//     }
//     return (
//         <div>
//             <h1>Country List</h1>
//             <ul>
//                 {listItems}
//             </ul>
//         </div>
//     );
// }

//using map
export default function Countrylist(){
    const countries = ["India", "USA", "UK", "Canada", "Australia"]
       return <div>
        <ul>
            {countries.map(item => <li key={item}>{item}</li>)}
        </ul>
    </div>
}
