type User = {
  name: string;
  email: string;
  age: number;
};

type Props = {
  user: User[];
};

export default function UserDetails({ user }: Props) {
  const [userInf] = user;

  if (!userInf) return <p>No user found</p>;

  const { name, email, age } = userInf;

  return (
    <>
      <h2>Welcome user: {name}</h2>
      <h3>Email: {email}</h3>
      <h4>Age: {age}</h4>
    </>
  );
}
