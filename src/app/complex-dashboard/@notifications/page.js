import { Card } from "../../../components/card";
import Link from 'next/link';


export default function Notifcations(){
    return(
        <Card>
            <h1>Notifications</h1>
            <p>This is the notifications compoent.</p>
            <div>
                <Link href="/complex-dashboard/archived">Archived</Link>
            </div>
        </Card>
    )
}