import App from './App.js';

function Product({name, rollno, course}) {
    return(
        <>
        <h1>{name}</h1>
        <p>Roll No: {rollno}</p>
        <p>Course: {course}</p>
        </>
    );
}

export default Product;