import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { fetchUserProfile, updateUserProfile } from '../../services/userService.js';
import { useUserStore } from '../../store/userStore.js';

const ProfilePage = () => {
  const setProfile = useUserStore((state) => state.setProfile);
  const profile = useUserStore((state) => state.profile);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: profile });

  const profileQuery = useQuery({
    queryKey: ['userProfile'],
    queryFn: fetchUserProfile
  });

  const updateMutation = useMutation({
    mutationFn: updateUserProfile,
    onSuccess: (user) => {
      if (user) {
        setProfile(user);
        reset(user);
      }
      toast.success('Profile updated successfully');
    }
  });

  useEffect(() => {
    if (profileQuery.data) {
      setProfile(profileQuery.data);
      reset(profileQuery.data);
    }
  }, [profileQuery.data, reset, setProfile]);

  const onSubmit = (values) => updateMutation.mutate(values);

  if (profileQuery.isLoading) {
    return (
      <div className="min-h-[300px] p-6 text-slate-200">
        Loading profile...
      </div>
    );
  }

  if (profileQuery.isError) {
    return (
      <div className="min-h-[300px] p-6 text-slate-200">
        Failed to load profile. Please refresh or sign in again.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Profile</p>
            <h1 className="text-3xl font-semibold text-slate-100">Your account</h1>
            <p className="mt-2 text-slate-400">Manage your interview settings and personal details.</p>
          </div>
          <Button onClick={profileQuery.refetch} variant="secondary">Refresh</Button>
        </div>
      </div>
      <form className="grid gap-6 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-6 shadow-soft md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Full name" defaultValue={profile.name} error={errors.name?.message} {...register('name', { required: 'Name is required' })} />
        <Input label="Email" defaultValue={profile.email} error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
        <Input
          label="Role"
          defaultValue={profile.role}
          error={errors.role?.message}
          {...register('role', {
            required: 'Role is required',
            validate: (value) => value.trim().length > 0 || 'Role must not be blank'
          })}
        />
        <Input
          label="Experience"
          defaultValue={profile.experience}
          error={errors.experience?.message}
          {...register('experience', {
            required: 'Experience is required',
            validate: (value) => value.trim().length > 0 || 'Experience must not be blank'
          })}
        />
        <Input label="Location" defaultValue={profile.location} error={errors.location?.message} {...register('location')} />
        <div className="md:col-span-2">
          <Button type="submit" disabled={updateMutation.isPending} className="w-full">
            {updateMutation.isPending ? 'Saving...' : 'Save changes'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProfilePage;
