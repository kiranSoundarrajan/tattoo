export const baseDocTransform = (_doc: unknown, ret: Record<string, unknown>) => {
  if (ret._id !== undefined) {
    ret.id = String(ret._id);
    delete ret._id;
  }
  delete ret.__v;
  return ret;
};

export const userDocTransform = (_doc: unknown, ret: Record<string, unknown>) => {
  baseDocTransform(_doc, ret);
  delete ret.password;
  delete ret.emailVerificationTokenHash;
  delete ret.emailVerificationExpires;
  delete ret.emailOtpHash;
  delete ret.emailOtpExpires;
  delete ret.emailOtpAttempts;
  delete ret.passwordResetTokenHash;
  delete ret.passwordResetExpires;
  return ret;
};

/** Converts a lean MongoDB document (_id) to API JSON shape (id). */
export const serializeLeanDoc = <T extends Record<string, any>>(
  doc: T | null
): (Omit<T, '_id' | '__v'> & { id: string }) | null => {
  if (!doc) return null;
  const { _id, __v, ...rest } = doc;
  return {
    ...rest,
    id: String(_id),
  } as Omit<T, '_id' | '__v'> & { id: string };
};

export const serializeLeanList = <T extends Record<string, any>>(docs: T[]) => {
  return docs.map((doc) => serializeLeanDoc(doc)!);
};
