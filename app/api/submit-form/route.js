import { NextResponse } from 'next/server';

const VALID_FORM_TYPES = new Set([
  'cta',
  'contact',
  'product',
  'accessory',
  'careers',
]);

function isValidFormType(formType) {
  return VALID_FORM_TYPES.has(formType);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { formType, eventId, sourceUrl, ...formData } = body;

    if (!formType || !isValidFormType(formType)) {
      return NextResponse.json(
        { success: false, error: 'Invalid form type' },
        { status: 400 }
      );
    }

    if (!(formData.name || '').trim()) {
      return NextResponse.json(
        { success: false, error: 'Name is required' },
        { status: 400 }
      );
    }

    if (!(formData.phone || '').trim()) {
      return NextResponse.json(
        { success: false, error: 'Phone is required' },
        { status: 400 }
      );
    }

    console.log('Website form submission', {
      formType,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      eventId,
      sourceUrl,
    });

    return NextResponse.json({
      success: true,
      message: 'Form submitted successfully',
    });
  } catch (error) {
    console.error('Error submitting form:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to submit form',
        details: error.message,
      },
      { status: 500 }
    );
  }
}
