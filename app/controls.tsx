"use client";

import Select from "react-select";

type ControlsProps = {
  sortKey: "name" | "company" | "email";
  ascending: boolean;
  onSortKeyChange: (key: "name" | "company" | "email") => void;
  onDirectionChange: (ascending: boolean) => void;
};

const Controls = ({
  sortKey,
  ascending,
  onSortKeyChange,
  onDirectionChange,
}: ControlsProps) => {
  const fieldOptions = [
    { label: "Name", value: "name" },
    { label: "Company", value: "company" },
    { label: "Email", value: "email" },
  ];

  const directionOptions = [
    { label: "Ascending", value: "ascending" },
    { label: "Descending", value: "descending" },
  ];

  return (
    <div className="gallery-controls controls">
      <div className="form-group group">
        <label htmlFor="sort-field" className="label">
          Sort Field
        </label>
        <Select
          options={fieldOptions}
          inputId="sort-field"
          className="input"
          value={fieldOptions.find((opt) => opt.value === sortKey)}
          onChange={(selected) =>
            selected &&
            onSortKeyChange(selected.value as "name" | "company" | "email")
          }
        />
      </div>

      <div className="form-group group">
        <label htmlFor="sort-direction" className="label">
          Sort Direction
        </label>
        <Select
          options={directionOptions}
          inputId="sort-direction"
          className="input"
          value={ascending ? directionOptions[0] : directionOptions[1]}
          onChange={(selected) =>
            selected && onDirectionChange(selected.value === "ascending")
          }
        />
      </div>
    </div>
  );
};

export default Controls;
