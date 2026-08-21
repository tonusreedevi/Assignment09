"use client";

import {
  FieldError,
  Input,
  Label,
  TextField,
  Select,
  ListBox,
  TextArea,
  Button,
  Card,
} from "@heroui/react";
import { useState } from "react";

const AddIdeaPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const idea = Object.fromEntries(formData.entries());
    
    // Add the selected category from state
    idea.category = selectedCategory || idea.category;
    
    // ---------------------------------------------------------
    // 👇 NEW: ADD THE USER ID HERE
    // ---------------------------------------------------------
    // 🔴 IMPORTANT: Replace 'USER_ID_GOES_HERE' with your actual auth logic!
    // Example: const currentUserId = localStorage.getItem("userId"); 
    // Example: const { user } = useUser(); const currentUserId = user.id;
    idea.userId = "USER_ID_GOES_HERE"; 
    // ---------------------------------------------------------

    // Clean up empty fields
    Object.keys(idea).forEach(key => {
      if (idea[key] === '') {
        delete idea[key];
      }
    });

    console.log("Submitting idea:", idea); // Debug log

    try {
      const res = await fetch('http://localhost:5000/idea', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(idea),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit idea');
      }

      setSuccess(true);
      // Reset form after successful submission
      e.currentTarget.reset();
      setSelectedCategory("");
      
      // Optional: redirect after delay
      setTimeout(() => {
        window.history.back();
      }, 2000);
      
    } catch (err) {
      setError(err.message);
      console.error('Error submitting idea:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Category options with unique keys
  const categoryOptions = [
    { id: "Technology", label: "Technology" },
    { id: "AI", label: "AI" },
    { id: "Health", label: "Health" },
    { id: "Education", label: "Education" },
    { id: "Finance", label: "Finance" },
    { id: "Environment", label: "Environment" },
    { id: "Social", label: "Social Impact" },
    { id: "Other", label: "Other" }
  ];

  return (
    <main className="min-h-screen bg-[#FAF9F6] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Page Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
            Startup Platform
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Add an Idea
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Share your startup idea with the community. Explain the problem,
            your proposed solution, and who you want to help.
          </p>
        </div>

        {/* Success/Error Messages */}
        {success && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700">
            ✅ Idea submitted successfully! Redirecting...
          </div>
        )}
        
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
            ❌ {error}
          </div>
        )}

        {/* Main Form Card */}
        <Card className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Card Header */}
          <div className="border-b border-slate-200 bg-white px-6 py-6 sm:px-8">
            <h2 className="text-lg font-semibold text-slate-900">
              Idea Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Provide the details below to submit your startup idea.
            </p>
          </div>

          <form onSubmit={onSubmit} className="p-6 sm:p-8">

            <div className="space-y-8">

              {/* =========================
                  BASIC INFORMATION
              ========================== */}
              <section>
                <div className="mb-5">
                  <h3 className="text-base font-semibold text-slate-900">
                    Basic Information
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Give your idea a clear identity.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                  {/* Idea Title */}
                  <div className="md:col-span-2">
                    <TextField name="ideaTitle" isRequired>
                      <Label className="text-sm font-medium text-slate-700">
                        Idea Title
                      </Label>

                      <Input
                        name="ideaTitle"
                        placeholder="e.g. Smart Learning Platform"
                        className="mt-2 min-h-12 rounded-xl border-slate-300 bg-white"
                      />

                      <FieldError />
                    </TextField>
                  </div>

                  {/* Category */}
                  <div>
                    <Select
                      name="category"
                      isRequired
                      className="w-full"
                      selectedKeys={selectedCategory ? [selectedCategory] : []}
                      onSelectionChange={(keys) => {
                        const selected = Array.from(keys)[0];
                        setSelectedCategory(selected);
                      }}
                    >
                      <Label className="text-sm font-medium text-slate-700">
                        Category
                      </Label>

                      <Select.Trigger className="mt-2 min-h-12 rounded-xl border-slate-300 bg-white">
                        <Select.Value />
                        <Select.Indicator />
                      </Select.Trigger>

                      <Select.Popover>
                        <ListBox>
                          {categoryOptions.map((option) => (
                            <ListBox.Item
                              key={option.id}
                              id={option.id}
                              textValue={option.label}
                            >
                              {option.label}
                              <ListBox.ItemIndicator />
                            </ListBox.Item>
                          ))}
                        </ListBox>
                      </Select.Popover>
                    </Select>
                  </div>

                  {/* Estimated Budget */}
                  <TextField name="estimatedBudget" type="number">
                    <Label className="text-sm font-medium text-slate-700">
                      Estimated Budget
                      <span className="ml-1 font-normal text-slate-400">
                        (Optional)
                      </span>
                    </Label>

                    <Input
                      name="estimatedBudget"
                      type="number"
                      placeholder="e.g. 5000"
                      className="mt-2 min-h-12 rounded-xl border-slate-300 bg-white"
                    />

                    <FieldError />
                  </TextField>

                  {/* Tags */}
                  <div className="md:col-span-2">
                    <TextField name="tags">
                      <Label className="text-sm font-medium text-slate-700">
                        Tags
                        <span className="ml-1 font-normal text-slate-400">
                          (Optional)
                        </span>
                      </Label>

                      <Input
                        name="tags"
                        placeholder="AI, education, productivity"
                        className="mt-2 min-h-12 rounded-xl border-slate-300 bg-white"
                      />

                      <p className="mt-2 text-xs text-slate-400">
                        Separate multiple tags with commas.
                      </p>

                      <FieldError />
                    </TextField>
                  </div>

                  {/* Image URL */}
                  <div className="md:col-span-2">
                    <TextField name="imageUrl">
                      <Label className="text-sm font-medium text-slate-700">
                        Image URL
                        <span className="ml-1 font-normal text-slate-400">
                          (Optional)
                        </span>
                      </Label>

                      <Input
                        name="imageUrl"
                        type="url"
                        placeholder="https://example.com/your-idea.jpg"
                        className="mt-2 min-h-12 rounded-xl border-slate-300 bg-white"
                      />

                      <FieldError />
                    </TextField>
                  </div>

                </div>
              </section>

              {/* Divider */}
              <div className="border-t border-slate-200" />

              {/* =========================
                  DESCRIPTION
              ========================== */}
              <section>
                <div className="mb-5">
                  <h3 className="text-base font-semibold text-slate-900">
                    Idea Description
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Explain your idea clearly and concisely.
                  </p>
                </div>

                <div className="space-y-6">

                  {/* Short Description */}
                  <TextField name="shortDescription" isRequired>
                    <Label className="text-sm font-medium text-slate-700">
                      Short Description
                    </Label>

                    <TextArea
                      name="shortDescription"
                      placeholder="Describe your startup idea in a few sentences..."
                      className="mt-2 min-h-28 rounded-xl border-slate-300 bg-white"
                    />

                    <FieldError />
                  </TextField>

                  {/* Detailed Description */}
                  <TextField name="detailedDescription" isRequired>
                    <Label className="text-sm font-medium text-slate-700">
                      Detailed Description
                    </Label>

                    <TextArea
                      name="detailedDescription"
                      placeholder="Explain how your idea works, what makes it different, and what you hope to achieve..."
                      className="mt-2 min-h-40 rounded-xl border-slate-300 bg-white"
                    />

                    <FieldError />
                  </TextField>

                </div>
              </section>

              {/* Divider */}
              <div className="border-t border-slate-200" />

              {/* =========================
                  PROBLEM & SOLUTION
              ========================== */}
              <section>
                <div className="mb-5">
                  <h3 className="text-base font-semibold text-slate-900">
                    Problem & Solution
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Clearly define the problem and how your idea addresses it.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6">

                  {/* Problem Statement */}
                  <TextField name="problemStatement" isRequired>
                    <Label className="text-sm font-medium text-slate-700">
                      Problem Statement
                    </Label>

                    <TextArea
                      name="problemStatement"
                      placeholder="What problem are you trying to solve?"
                      className="mt-2 min-h-36 rounded-xl border-slate-300 bg-white"
                    />

                    <FieldError />
                  </TextField>

                  {/* Proposed Solution */}
                  <TextField name="proposedSolution" isRequired>
                    <Label className="text-sm font-medium text-slate-700">
                      Proposed Solution
                    </Label>

                    <TextArea
                      name="proposedSolution"
                      placeholder="How does your startup idea solve this problem?"
                      className="mt-2 min-h-36 rounded-xl border-slate-300 bg-white"
                    />

                    <FieldError />
                  </TextField>

                </div>
              </section>

              {/* Divider */}
              <div className="border-t border-slate-200" />

              {/* =========================
                  TARGET AUDIENCE
              ========================== */}
              <section>
                <div className="mb-5">
                  <h3 className="text-base font-semibold text-slate-900">
                    Target Audience
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Tell us who would benefit most from your idea.
                  </p>
                </div>

                <TextField name="targetAudience" isRequired>
                  <Label className="text-sm font-medium text-slate-700">
                    Target Audience
                  </Label>

                  <TextArea
                    name="targetAudience"
                    placeholder="e.g. University students, small business owners, healthcare professionals..."
                    className="mt-2 min-h-32 rounded-xl border-slate-300 bg-white"
                  />

                  <FieldError />
                </TextField>
              </section>

              {/* =========================
                  ACTIONS
              ========================== */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">

                <Button
                  type="button"
                  variant="outline"
                  className="min-h-11 rounded-xl border-slate-300 px-6 text-slate-700"
                  onPress={() => window.history.back()}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  isDisabled={isLoading}
                  className="min-h-11 rounded-xl bg-[#0B3D6F] px-8 font-medium text-white hover:bg-[#092F55] disabled:opacity-50"
                >
                  {isLoading ? 'Submitting...' : 'Submit Idea'}
                </Button>

              </div>

            </div>
          </form>
        </Card>

      </div>
    </main>
  );
};

export default AddIdeaPage;