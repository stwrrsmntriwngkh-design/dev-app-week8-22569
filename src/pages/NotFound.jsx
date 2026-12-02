import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div>
      <h1>ไม่พบหน้าที่ต้องการ</h1>
      <Link to="/">กลับหน้าแรก</Link>
    </div>
  );
}
