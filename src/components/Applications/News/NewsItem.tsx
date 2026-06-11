interface NewsItemProps {
  name: string;
  email: string;
  body: string;
}

export const NewsItem = ({ name, email, body }: NewsItemProps) => {
  return (
    <div className="p-4 border-2 rounded-xl border-slate-400">
      <h3 className="font-bold">{name}</h3>
      <p className="mb-2 text-sm text-slate-600">{email}</p>
      <p>{body}</p>
    </div>
  );
};
