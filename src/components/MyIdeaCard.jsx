"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Card,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input,
  TextArea,
} from "@heroui/react";

export default function MyIdeaCard({
  idea,
  userId,
  onIdeaDeleted,
  onIdeaUpdated,
}) {
  // =========================
  // UPDATE MODAL
  // =========================
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // =========================
  // DELETE MODAL
  // =========================
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // =========================
  // TAGS
  // =========================
  const getTags = () => {
    if (!idea?.tags) return [];

    if (Array.isArray(idea.tags)) {
      return idea.tags;
    }

    return String(idea.tags)
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  };

  const tags = getTags();

  // =========================
  // UPDATE IDEA
  // =========================
  const handleUpdateIdea = async (e) => {
    e.preventDefault();

    setIsUpdating(true);

    try {
      const formData = new FormData(e.currentTarget);

      const updatedData = Object.fromEntries(formData.entries());

      // Keep user ID
      updatedData.userId = userId;

      // Convert tags to array
      if (updatedData.tags) {
        updatedData.tags = updatedData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean);
      } else {
        updatedData.tags = [];
      }

      console.log("Updating idea:", updatedData);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/ideas/${idea._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedData),
        }
      );

      const contentType = res.headers.get("content-type");

      if (!res.ok) {
        let message = "Failed to update idea";

        if (contentType?.includes("application/json")) {
          const errorData = await res.json();
          message =
            errorData?.message ||
            errorData?.error ||
            message;
        } else {
          const errorText = await res.text();
          console.error("Server response:", errorText);
        }

        throw new Error(message);
      }

      let data = null;

      if (contentType?.includes("application/json")) {
        data = await res.json();
      }

      console.log("Idea updated:", data);

      setIsUpdateModalOpen(false);

      if (onIdeaUpdated) {
        onIdeaUpdated();
      }
    } catch (error) {
      console.error("Update error:", error);
      alert(error.message || "Failed to update idea");
    } finally {
      setIsUpdating(false);
    }
  };

  // =========================
  // DELETE IDEA
  // =========================
  const handleDeleteIdea = async () => {
    setIsDeleting(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/ideas/${idea._id}?userId=${userId}`,
        {
          method: "DELETE",
        }
      );

      const contentType = res.headers.get("content-type");

      if (!res.ok) {
        let message = "Failed to delete idea";

        if (contentType?.includes("application/json")) {
          const errorData = await res.json();

          message =
            errorData?.message ||
            errorData?.error ||
            message;
        } else {
          const errorText = await res.text();
          console.error("Server response:", errorText);
        }

        throw new Error(message);
      }

      console.log("Idea deleted successfully");

      setIsDeleteModalOpen(false);

      if (onIdeaDeleted) {
        onIdeaDeleted();
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message || "Failed to delete idea");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      {/* =====================================================
          IDEA CARD
      ====================================================== */}
      <Card className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">

        {/* IMAGE */}
        <div className="relative h-[200px] w-full bg-slate-100">
          {idea?.imageUrl ? (
            <Image
              src={idea.imageUrl}
              alt={idea?.ideaTitle || "Idea image"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-slate-100">
              <div className="text-center">
                <svg
                  className="mx-auto h-12 w-12 text-slate-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>

                <p className="mt-1 text-xs text-slate-400">
                  No image
                </p>
              </div>
            </div>
          )}
        </div>

        {/* CONTENT */}
        <div className="flex flex-grow flex-col space-y-3 p-6">

          {/* TITLE + CATEGORY */}
          <div className="flex items-start justify-between gap-3">
            <h3 className="line-clamp-1 text-lg font-semibold text-slate-900">
              {idea?.ideaTitle || "Untitled Idea"}
            </h3>

            <span className="ml-2 whitespace-nowrap rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-600">
              {idea?.category || "Other"}
            </span>
          </div>

          {/* DESCRIPTION */}
          <p className="line-clamp-2 flex-grow text-sm text-slate-600">
            {idea?.shortDescription ||
              "No description available."}
          </p>

          {/* BUDGET */}
          {idea?.estimatedBudget && (
            <p className="text-sm font-medium text-green-600">
              Budget: $
              {Number(idea.estimatedBudget).toLocaleString()}
            </p>
          )}

          {/* TAGS */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {tags.slice(0, 3).map((tag, index) => (
                <span
                  key={`${tag}-${index}`}
                  className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700"
                >
                  {tag}
                </span>
              ))}

              {tags.length > 3 && (
                <span className="px-2 py-1 text-xs text-slate-500">
                  +{tags.length - 3}
                </span>
              )}
            </div>
          )}

          {/* FOOTER */}
          <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-3 sm:flex-row">

            <span className="text-xs text-slate-400">
              {idea?.createdAt
                ? new Date(
                    idea.createdAt
                  ).toLocaleDateString()
                : ""}
            </span>

            <div className="flex gap-2">

              {/* EDIT */}
              <Button
                size="sm"
                className="rounded-xl bg-yellow-500 px-3 py-1.5 text-xs text-white hover:bg-yellow-600"
                onPress={() =>
                  setIsUpdateModalOpen(true)
                }
              >
                Edit
              </Button>

              {/* DELETE */}
              <Button
                size="sm"
                className="rounded-xl bg-red-600 px-3 py-1.5 text-xs text-white hover:bg-red-700"
                onPress={() =>
                  setIsDeleteModalOpen(true)
                }
              >
                Delete
              </Button>

              {/* DETAILS */}
              <Link href={`/ideas/${idea?._id}`}>
                <Button
                  size="sm"
                  className="rounded-xl bg-[#0B3D6F] px-4 py-1.5 text-sm text-white hover:bg-[#092F55]"
                >
                  Details →
                </Button>
              </Link>

            </div>
          </div>
        </div>
      </Card>

      {/* =====================================================
          UPDATE MODAL
      ====================================================== */}
      <Modal
        isOpen={isUpdateModalOpen}
        onOpenChange={setIsUpdateModalOpen}
        size="3xl"
        scrollBehavior="inside"
      >
        {(onClose) => (
          <form onSubmit={handleUpdateIdea}>

            <ModalHeader className="text-slate-900">
              Update Idea
            </ModalHeader>

            <ModalBody className="gap-4">

              {/* TITLE */}
              <Input
                name="ideaTitle"
                label="Idea Title"
                defaultValue={idea?.ideaTitle || ""}
                isRequired
              />

              {/* CATEGORY + BUDGET */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                <div>
                  <label
                    htmlFor="category"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Category
                  </label>

                  <select
                    id="category"
                    name="category"
                    defaultValue={idea?.category || "Other"}
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#0B3D6F] focus:ring-1 focus:ring-[#0B3D6F]"
                  >
                    <option value="Technology">
                      Technology
                    </option>

                    <option value="AI">
                      AI
                    </option>

                    <option value="Health">
                      Health
                    </option>

                    <option value="Education">
                      Education
                    </option>

                    <option value="Finance">
                      Finance
                    </option>

                    <option value="Environment">
                      Environment
                    </option>

                    <option value="Social">
                      Social Impact
                    </option>

                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

                <Input
                  name="estimatedBudget"
                  type="number"
                  label="Estimated Budget"
                  defaultValue={
                    idea?.estimatedBudget || ""
                  }
                />

              </div>

              {/* TAGS */}
              <Input
                name="tags"
                label="Tags"
                placeholder="AI, startup, education"
                defaultValue={tags.join(", ")}
              />

              {/* SHORT DESCRIPTION */}
              <TextArea
                name="shortDescription"
                label="Short Description"
                defaultValue={
                  idea?.shortDescription || ""
                }
                isRequired
              />

              {/* DETAILED DESCRIPTION */}
              <TextArea
                name="detailedDescription"
                label="Detailed Description"
                defaultValue={
                  idea?.detailedDescription || ""
                }
                isRequired
              />

              {/* PROBLEM STATEMENT */}
              <TextArea
                name="problemStatement"
                label="Problem Statement"
                defaultValue={
                  idea?.problemStatement || ""
                }
                isRequired
              />

              {/* PROPOSED SOLUTION */}
              <TextArea
                name="proposedSolution"
                label="Proposed Solution"
                defaultValue={
                  idea?.proposedSolution || ""
                }
                isRequired
              />

              {/* TARGET AUDIENCE */}
              <TextArea
                name="targetAudience"
                label="Target Audience"
                defaultValue={
                  idea?.targetAudience || ""
                }
                isRequired
              />

              {/* IMAGE URL */}
              <Input
                name="imageUrl"
                label="Image URL"
                type="url"
                defaultValue={idea?.imageUrl || ""}
              />

            </ModalBody>

            <ModalFooter>

              <Button
                type="button"
                variant="light"
                onPress={onClose}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="bg-[#0B3D6F] text-white"
                isLoading={isUpdating}
              >
                Update Idea
              </Button>

            </ModalFooter>
          </form>
        )}
      </Modal>

      {/* =====================================================
          DELETE MODAL
      ====================================================== */}
      <Modal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
      >
        {(onClose) => (
          <>
            <ModalHeader className="text-red-600">
              Delete Idea
            </ModalHeader>

            <ModalBody>
              <p className="text-slate-600">
                Are you sure you want to delete this
                idea? This action cannot be undone.
              </p>

              <div className="mt-3 rounded-xl bg-slate-50 p-4">
                <p className="font-medium text-slate-900">
                  {idea?.ideaTitle || "Untitled Idea"}
                </p>
              </div>
            </ModalBody>

            <ModalFooter>

              <Button
                type="button"
                variant="light"
                onPress={onClose}
              >
                Cancel
              </Button>

              <Button
                type="button"
                color="danger"
                isLoading={isDeleting}
                onPress={handleDeleteIdea}
              >
                Delete Permanently
              </Button>

            </ModalFooter>
          </>
        )}
      </Modal>
    </>
  );
}