import type { ChangeEvent } from "react";
import { FiSearch } from "react-icons/fi";

type CommonSearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

const CommonSearch = ({
  value,
  onChange,
  placeholder = "Search",
  className = "",
}: CommonSearchProps) => {
  return (
    <div className={`input-group ${className}`} style={{ maxWidth: "280px" }}>
      <span className="input-group-text">
        <FiSearch />
      </span>
      <input
        type="text"
        className="form-control"
        placeholder={placeholder}
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          onChange(event.target.value)
        }
      />
    </div>
  );
};

export default CommonSearch;
