import  { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../redux/slices/authSlice';
import { toast } from 'react-toastify';

const Profile = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [name, setName] = useState(userInfo?.name || '');
  const [phone, setPhone] = useState(userInfo?.phone || '');
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(updateProfile({ name, phone }));
    toast.success('Profile updated');
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4>Profile</h4>
        <form onSubmit={handleSubmit}>
          <input type="text" className="form-control mb-2" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
          <input type="email" className="form-control mb-2" value={userInfo?.email} disabled />
          <input type="text" className="form-control mb-2" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
          <button type="submit" className="btn btn-primary">Update</button>
        </form>
      </div>
    </div>
  );
};

export default Profile;