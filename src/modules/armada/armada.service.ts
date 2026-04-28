import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import {
  DataTableQuery,
  DataTableResponse,
} from '../../common/utils/datatable.helper';
import { CreateArmadaDto, UpdateArmadaDto } from './dto/armada.dto';

@Injectable()
export class ArmadaService {
  constructor(private readonly dataSource: DataSource) {}

  async getDataTable(
    query: DataTableQuery,
    companyCode?: string,
  ): Promise<DataTableResponse<any>> {
    const search = `%${query.search ?? ''}%`;
    const start = query.start ?? 0;
    const length = query.length ?? 10;

    // TODO: Sesuaikan nama tabel dengan DB SISTROPI
    const data = await this.dataSource.query(
      `SELECT * FROM Armada
       WHERE (@0 = '%%' OR Nopol LIKE @0 OR JenisArmada LIKE @0)
         AND (@1 IS NULL OR CompanyCode = @1)
       ORDER BY CreatedDate DESC
       OFFSET @2 ROWS FETCH NEXT @3 ROWS ONLY`,
      [search, companyCode ?? null, start, length],
    );

    const [{ total }] = await this.dataSource.query(
      `SELECT COUNT(*) AS total FROM Armada
       WHERE (@0 = '%%' OR Nopol LIKE @0 OR JenisArmada LIKE @0)
         AND (@1 IS NULL OR CompanyCode = @1)`,
      [search, companyCode ?? null],
    );

    return {
      draw: query.draw ?? 1,
      recordsTotal: Number(total),
      recordsFiltered: Number(total),
      data,
    };
  }

  async create(dto: CreateArmadaDto) {
    // TODO: Sesuaikan kolom tabel Armada
    await this.dataSource.query(
      `INSERT INTO Armada (Nopol, JenisArmada, CompanyCode, Keterangan, CreatedDate)
       VALUES (@0, @1, @2, @3, GETDATE())`,
      [dto.nopol, dto.jenisArmada, dto.companyCode ?? null, dto.keterangan ?? null],
    );
    return { message: 'Armada berhasil ditambahkan' };
  }

  async update(dto: UpdateArmadaDto) {
    await this.dataSource.query(
      `UPDATE Armada SET Nopol=@0, JenisArmada=@1, Keterangan=@2, UpdatedDate=GETDATE()
       WHERE Id=@3`,
      [dto.nopol, dto.jenisArmada, dto.keterangan ?? null, dto.id],
    );
    return { message: 'Armada berhasil diperbarui' };
  }

  async delete(id: string) {
    await this.dataSource.query(`DELETE FROM Armada WHERE Id=@0`, [id]);
    return { message: 'Armada berhasil dihapus' };
  }
}
