import FacultyTree from '../../../components/admin/FacultyTree';
import AdminNav from '../../../components/admin/AdminNav';
function Faculty() {
  return (
    <div className='w-full bg-white'>
      <AdminNav/>
      <div className='w max-w-7xl px-5 mx-auto'>

    <FacultyTree/>
      </div>
    </div>
  );
}
export default Faculty;