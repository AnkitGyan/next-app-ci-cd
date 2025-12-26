import { client } from "@repo/db";
import styles from "./page.module.css";

export default async function Home() {
  const user = await client.user.findFirst() 
  return (
    <div className={styles.page}>
      {user? user.username : "No user added yet"}
      {user? user.password : "No password found"}
    </div>
  );
}