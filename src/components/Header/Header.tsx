import { NewTaskForm } from '@components/NewTaskForm';

type HeaderProps = {
  onAdd: (title: string) => void;
};
export default function Header({ onAdd }: HeaderProps) {
  return (
    <header className="header">
      <h1>todos</h1>
      <NewTaskForm onAdd={onAdd} />
    </header>
  );
}
