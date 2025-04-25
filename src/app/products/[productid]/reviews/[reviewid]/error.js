// "use client";

// export default function Error({error}){
//     return (
//         <div>
//             <h1>Something went wrong</h1>
//             <p>{error.message}</p>
//             <p>We are working on fixing this issue.</p>
//         </div>
//     );
// }

// // error boundaries for the component
// // This will catch errors in the component tree below it
// // and display the error message



// Recovering from errors
"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function ErrorBoundary({error, reset}){

    const router = useRouter();
    const reload = () => {
        startTransition(() => {
            router.refresh();
            reset();
        });
    }

    return(
        <div>
            <h1>Something went wrong</h1>
            <p>{error.message}</p>
            <button onClick={() => reload()}>Try again</button>
        </div>
    );
}