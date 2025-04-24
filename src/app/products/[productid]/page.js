import {Metadata } from 'next';

export const generateMetadata = async ({params}) => {
    return {
        title: `Product Details - ${params.productid}`,
        description: 'Product details page',    
    };
}

export default async function ProductDetails({params}){
    return (
        <div>
            <h1>Product Details : {params.productid} </h1>
            <p>Product details will be displayed here.</p>
        </div>
    )
}