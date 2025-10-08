"use client";

import { useState, useMemo } from "react";
import Avatar from "boring-avatars";
import {
  FaRegCircleXmark,
  FaLocationDot,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa6";

import Controls from "./controls";
import Modal from "./modal";
import { User } from "./types/user";

export type GalleryProps = {
  users: User[];
};

const Gallery = ({ users }: GalleryProps) => {
  const [sortKey, setSortKey] = useState<"name" | "company" | "email">("name");
  const [ascending, setAscending] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sortedUsers = useMemo(() => {
    return [...users].sort((a, b) => {
      let fieldA = "";
      let fieldB = "";

      switch (sortKey) {
        case "name":
          fieldA = a.name.toLowerCase();
          fieldB = b.name.toLowerCase();
          break;
        case "company":
          fieldA = a.company.name.toLowerCase();
          fieldB = b.company.name.toLowerCase();
          break;
        case "email":
          fieldA = a.email.toLowerCase();
          fieldB = b.email.toLowerCase();
          break;
      }

      if (fieldA < fieldB) return ascending ? -1 : 1;
      if (fieldA > fieldB) return ascending ? 1 : -1;
      return 0;
    });
  }, [users, sortKey, ascending]);

  const handleModalOpen = (id: number) => {
    const user = sortedUsers.find((u) => u.id === id) || null;
    if (user) {
      setSelectedUser(user);
      setIsModalOpen(true);
    }
  };

  const handleModalClose = () => {
    setSelectedUser(null);
    setIsModalOpen(false);
  };

  return (
    <div className="user-gallery">
      <div className="heading">
        <h1 className="title">Users</h1>
        <Controls
          sortKey={sortKey}
          ascending={ascending}
          onSortKeyChange={setSortKey}
          onDirectionChange={setAscending}
        />
      </div>

      <div className="items">
        {sortedUsers.map((user) => (
          <div
            key={user.id}
            className="item user-card"
            onClick={() => handleModalOpen(user.id)}
          >
            <div className="body">
              <Avatar
                size={96}
                name={user.name}
                variant="marble"
                colors={["#92A1C6", "#146A7C", "#F0AB3D", "#C271B4", "#C20D90"]}
              />
            </div>
            <div className="info">
              <div className="name">{user.name}</div>
              <div className="company">{user.company.name}</div>
            </div>
          </div>
        ))}

        <Modal isOpen={isModalOpen} onClose={handleModalClose}>
          {selectedUser && (
            <div className="user-panel">
              <div className="header">
                <div
                  role="button"
                  tabIndex={0}
                  className="close"
                  onClick={handleModalClose}
                >
                  <FaRegCircleXmark size={32} />
                </div>
              </div>
              <div className="body">
                <div className="user-info info">
                  <div className="avatar">
                    <Avatar
                      size={240}
                      name={selectedUser.name}
                      variant="marble"
                      colors={[
                        "#92A1C6",
                        "#146A7C",
                        "#F0AB3D",
                        "#C271B4",
                        "#C20D90",
                      ]}
                    />
                  </div>
                  <div className="name">
                    {selectedUser.name} ({selectedUser.username})
                  </div>
                  <div className="field">
                    <FaLocationDot className="icon" />
                    <div className="data">{`${selectedUser.address.street}, ${selectedUser.address.suite}, ${selectedUser.address.city}`}</div>
                  </div>
                  <div className="field">
                    <FaPhone className="icon" />
                    <div className="value">{selectedUser.phone}</div>
                  </div>
                  <div className="field">
                    <FaEnvelope className="icon" />
                    <div className="value">{selectedUser.email}</div>
                  </div>
                  <div className="company">
                    <div className="name">{selectedUser.company.name}</div>
                    <div className="catchphrase">
                      {selectedUser.company.catchPhrase}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default Gallery;
