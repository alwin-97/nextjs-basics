export default function ReviewDetails({ params }) {
    return (
        <div>
            <h1>Product ID: {params.productid}</h1>
            <h2>Review ID: {params.reviewid}</h2>
            <p>Review details will be displayed here.</p>
        </div>
    );
}


// Client Component & Client side Rendering
// 'use client';

// import { useParams } from 'next/navigation';

// export default function ReviewDetails() {
//     const params = useParams();

//     return (
//         <div>
//             <h1>Product ID: {params.productid}</h1>
//             <h2>Review ID: {params.reviewid}</h2>
//             <p>Review details will be displayed here.</p>
//         </div>
//     );
// }
