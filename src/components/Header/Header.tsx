import { NewTodoInput } from '@components/NewTodoInput';

type HeaderProps = {
  onAdd: (title: string) => void;
};
export default function Header({ onAdd }: HeaderProps) {
  return (
    <header className="header">
      <h1>todos</h1>
      <NewTodoInput onAdd={onAdd} />
    </header>
  );
}
