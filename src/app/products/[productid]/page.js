export default async function ProductDetails({params}){
    return (
        <div>
            <h1>Product Details : {params.productid} </h1>
            <p>Product details will be displayed here.</p>
        </div>
    )
}