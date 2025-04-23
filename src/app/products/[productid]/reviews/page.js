export default function ProductReviews({ params }) {
    return (
        <div>
            <h1>Product Reviews</h1>
            <p>Product ID: {params.productid}</p>
            <p>Reviews will be displayed here.</p>
        </div>
    )
}