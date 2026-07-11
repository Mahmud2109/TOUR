exports.adminSchema = z.object({
  name: z
    .string({
      invalid_type_error: "Ismingizni matnda kiriting",
      required_error: "Ismni kiritish majburiy",
    })
    .min(1, "Ismni yozing"),
      email: z
    .string({
      invalid_type_error: "Emailni matnda kiriting",
      required_error: "Emailni kiritish majburiy",
    })
});


exports.updateAdminSchema = z.object({
  name: z
    .string({
      invalid_type_error: "Ismni matnda kiriting",
      required_error: "Ismni kiritish majburiy",
    })
    .min(1, "Ismni kiritish majburiy")
    .optional(),

  email: z
    .string({
      invalid_type_error: "Emailni matnda kiriting",
      required_error: "Emailni kiritish majburiy",
    })
    .min(1, "Emailni kiritish majburiy")
    .email("Email notogri kiritilgan")
    .optional(),

  password: z
    .string({
      invalid_type_error: "Parolni matnda kiriting",
      required_error: "Parolni kiritish majburiy",
    })
    .min(1, "Parolni kiritish majburiy")
    .optional(),
});

module.exports = {adminSchema, updateAdminSchema}