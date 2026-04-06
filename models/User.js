const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  enrolledCourses: [{
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
    },
    courseName: String,
    video: String,
    videoWatched: {
      type: Boolean,
      default: false,
    },
    modules: [{
      name: String,
      assignments: [{
        name: String,
        questions: [{
          q: String,
          options: [String],
          correct: Number,
        }],
        completed: {
          type: Boolean,
          default: false,
        },
        score: {
          type: Number,
          default: 0,
        },
      }],
    }],
    enrolledAt: {
      type: Date,
      default: Date.now,
    },
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('User', UserSchema);
