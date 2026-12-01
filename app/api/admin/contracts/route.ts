import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const contract = await prisma.contract.findUnique({
      where: { id },
      include: {
        company: true,
      },
    });

    if (!contract) {
      return NextResponse.json(
        { success: false, message: 'Contrato no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, contract });
  } catch (error) {
    console.error('Error getting contract:', error);
    return NextResponse.json({ success: false, message: 'Error interno' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json(
        { success: false, message: 'El estado es requerido' },
        { status: 400 }
      );
    }

    const contract = await prisma.contract.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ success: true, contract });
  } catch (error) {
    console.error('Error updating contract:', error);
    return NextResponse.json({ success: false, message: 'Error interno' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.contract.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Contrato eliminado' });
  } catch (error) {
    console.error('Error deleting contract:', error);
    return NextResponse.json({ success: false, message: 'Error interno' }, { status: 500 });
  }
}