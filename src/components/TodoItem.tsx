import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

interface TodoItemProps {
  id: number;
  text: string;
  completed: boolean;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

export default function TodoItem({ id, text, completed, toggleTodo, deleteTodo }: TodoItemProps) {
  return (
    <div className="flex items-center justify-between p-2 border-b">
      <div className="flex items-center gap-2">
        <Checkbox checked={completed} onCheckedChange={() => toggleTodo(id)} />
        <span className={completed ? "line-through text-gray-400" : ""}>{text}</span>
      </div>
      <Button variant="destructive" size="sm" onClick={() => deleteTodo(id)}>
        Delete
      </Button>
    </div>
  );
}
