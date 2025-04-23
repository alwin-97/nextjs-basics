export default function ReviewDetails({ params }) {
    return (
        <div>
            <h1>Product ID: {params.productid}</h1>
            <h2>Review ID: {params.reviewid}</h2>
            <p>Review details will be displayed here.</p>
        </div>
    );
}