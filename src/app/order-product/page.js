"use client";

import { useRouter } from 'next/navigation';

export default function OrderProduct(){

    const router = useRouter();

    const orderProduct = () => {
        console.log("Order Product");
        router.replace('/');
        // router.push('/');
    };

    return(
        <div>
            <h1>Product Order Page</h1>
            <hr/>
            <br/>
            <br/>
            <br/>
            <br/>
            <button onClick={orderProduct}>Order Product</button>
        </div>
    );
}