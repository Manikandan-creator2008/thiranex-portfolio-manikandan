import mongoose, { Schema, type Document } from 'mongoose';

export type ProjectStatus = 'Hackathon Project' | 'Planned Project' | 'Completed';

export interface ProjectRecord {
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  status: ProjectStatus;
  categories: string[];
  plannedFeatures?: string[];
  order: number;
  featured: boolean;
}

export interface ProjectDocument extends ProjectRecord, Document {
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<ProjectDocument>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: /^[a-z0-9-]+$/,
      maxlength: 80,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    subtitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 400,
    },
    fullDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ['Hackathon Project', 'Planned Project', 'Completed'],
      required: true,
    },
    categories: {
      type: [String],
      default: [],
      validate: {
        validator: (items: string[]) => items.length <= 8 && items.every((i) => i.trim().length > 0 && i.length <= 60),
        message: 'Categories must contain up to 8 concise labels.',
      },
    },
    plannedFeatures: {
      type: [String],
      default: undefined,
      validate: {
        validator: (items?: string[]) => !items || (items.length <= 20 && items.every((i) => i.trim().length > 0 && i.length <= 160)),
        message: 'Planned features must contain up to 20 valid items.',
      },
    },
    order: {
      type: Number,
      default: 0,
      min: 0,
    },
    featured: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

ProjectSchema.index({ order: 1, createdAt: 1 });

export const ProjectModel =
  (mongoose.models.Project as mongoose.Model<ProjectDocument>) ||
  mongoose.model<ProjectDocument>('Project', ProjectSchema);
