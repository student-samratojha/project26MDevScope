const mongoose = require("mongoose");

const auditSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    action: {
      type: String,
      required: true,
    },
    route: {
      type: String,
      required: true,
    },
    method: {
      type: String,
      required: true,
    },
    ip: {
      type: String,
      required: true,
    },
    userAgent: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// auto keep only latest 90 records
auditSchema.post("save", async function () {
  const Audit = mongoose.model("Audit");

  const total = await Audit.countDocuments();

  if (total > 90) {
    const oldRecords = await Audit.find()
      .sort({ createdAt: 1 })
      .limit(total - 90);

    const ids = oldRecords.map(item => item._id);

    await Audit.deleteMany({
      _id: { $in: ids },
    });
  }
});

module.exports = mongoose.model("Audit", auditSchema);