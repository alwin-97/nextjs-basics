import { Card } from "../../../../components/card";
import Link from 'next/link';


export default function ArchivedNotifcations(){
    return(
        <Card>
            <h1>Archived Notifications</h1>
            <p>This is the archived notifications compoent.</p>
            <div>
                <Link href="/complex-dashboard">Default</Link>
            </div>
        </Card>
    )
}