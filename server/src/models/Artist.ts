import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface ArtistAttributes {
  id: number;
  name: string;
  bio: string;
  photoUrl: string;
  specialization: string; // Store as JSON string
  experience: number;
  instagram?: string;
}

interface ArtistCreationAttributes extends Optional<ArtistAttributes, 'id'> {}

class Artist extends Model<ArtistAttributes, ArtistCreationAttributes> 
  implements ArtistAttributes {
  
  public id!: number;
  public name!: string;
  public bio!: string;
  public photoUrl!: string;
  public specialization!: string;
  public experience!: number;
  public instagram?: string;
}

Artist.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    photoUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    specialization: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    experience: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    instagram: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Artist',
    tableName: 'artists',
    timestamps: true,
  }
);

export default Artist;