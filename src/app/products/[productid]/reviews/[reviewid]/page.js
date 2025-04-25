
function getRandomInt(count){
    return Math.floor(Math.random() * count);
}

export default async function ReviewDetails({ params }) {
   
    const random = getRandomInt(2);
    if (random === 1) {
        throw new Error("An error occurred while fetching the review details.");
    }
   
    const {productid, reviewid} = await params;

    return (
        <div>
            <h1>Product ID: {productid}</h1>
            <h2>Review ID: {reviewid}</h2>
            <p>Review details will be displayed here.</p>
        </div>
    );
}