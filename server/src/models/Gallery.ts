import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

// Define attributes
interface GalleryAttributes {
  id: number;
  title: string;
  description?: string;
  imageUrl: string;
  type: 'image' | 'video';
  category: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Define creation attributes (id optional for create)
interface GalleryCreationAttributes extends Optional<GalleryAttributes, 'id' | 'description'> {}

class Gallery extends Model<GalleryAttributes, GalleryCreationAttributes> implements GalleryAttributes {
  public id!: number;
  public title!: string;
  public description?: string;
  public imageUrl!: string;
  public type!: 'image' | 'video';
  public category!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Gallery.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 200],
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('image', 'video'),
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Gallery',
    tableName: 'gallery',
    timestamps: true,
  }
);

export default Gallery;