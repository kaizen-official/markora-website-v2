export async function submitWebsiteForm(formPayload) {
  const { formType, ...formData } = formPayload;

  const response = await fetch('/api/submit-form', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      formType,
      ...formData,
      sourceUrl: typeof window !== 'undefined' ? window.location.href : '',
    }),
  });

  return response.json();
}
